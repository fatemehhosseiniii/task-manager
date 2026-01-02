"use strict";
/**
 * Task Management TypeScript Module
 * Handles task status updates via API
 */
/**
 * Updates task status to completed
 * @param checkbox - The checkbox element that triggered the update
 */
async function updateTaskStatus(checkbox) {
    const taskId = checkbox.getAttribute('data-task-id');
    if (!taskId) {
        console.error('Task ID not found');
        return;
    }
    // Disable checkbox during request
    checkbox.disabled = true;
    try {
        const response = await fetch(`/task/${taskId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        if (response.ok) {
            // Update UI without reload
            const taskCard = checkbox.closest('.task-card');
            const taskFooter = taskCard.querySelector('.task-footer');
            const checkboxLabel = taskFooter.querySelector('.task-checkbox-label');
            
            // Replace checkbox with completed status
            checkboxLabel.outerHTML = '<span class="task-status status-completed">✅ انجام شده</span>';
        }
        else {
            // Revert checkbox state on error
            checkbox.checked = false;
            checkbox.disabled = false;
            alert('خطا در به‌روزرسانی وضعیت تسک');
        }
    }
    catch (error) {
        console.error('Error updating task status:', error);
        checkbox.checked = false;
        checkbox.disabled = false;
        alert('خطا در ارتباط با سرور');
    }
}
/**
 * Initialize task event listeners
 */
function init() {
    // Use event delegation for dynamically added checkboxes
    document.addEventListener('change', function (event) {
        const target = event.target;
        if (target && target.classList.contains('task-checkbox')) {
            updateTaskStatus(target);
        }
    });
}
/**
 * Delete task
 * @param button - The delete button element
 */
async function deleteTask(button) {
    const taskId = button.getAttribute('data-task-id');
    if (!taskId) {
        console.error('Task ID not found');
        return;
    }
    // Confirm deletion
    if (!confirm('آیا مطمئن هستید که می‌خواهید این تسک را حذف کنید؟')) {
        return;
    }
    // Disable button during request
    button.disabled = true;
    button.textContent = '...';
    try {
        const response = await fetch(`/task/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        if (response.ok) {
            // Remove task card from DOM
            const taskCard = button.closest('.task-card');
            if (taskCard) {
                taskCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                taskCard.style.opacity = '0';
                taskCard.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    taskCard.remove();
                }, 300);
            }
        }
        else {
            const errorData = await response.json().catch(() => ({}));
            alert('خطا در حذف تسک: ' + (errorData.message || 'خطای نامشخص'));
            button.disabled = false;
            button.textContent = '🗑️';
        }
    }
    catch (error) {
        console.error('Error deleting task:', error);
        alert('خطا در ارتباط با سرور');
        button.disabled = false;
        button.textContent = '🗑️';
    }
}
/**
 * Add task to DOM
 * @param task - Task object to add
 */
function addTaskToDOM(task) {
    const tasksGrid = document.querySelector('.tasks-grid');
    if (!tasksGrid) {
        return;
    }
    
    // Calculate priority level and label
    const priority = Number(task.priority) || 0;
    const priorityLevel = priority >= 3 ? 'high' : priority >= 2 ? 'medium' : 'low';
    const priorityLabel = priority >= 3 ? 'بالا' : priority >= 2 ? 'متوسط' : 'پایین';
    
    // Create task card HTML
    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';
    taskCard.style.opacity = '0';
    taskCard.style.transform = 'scale(0.9)';
    
    const statusHTML = task.status 
        ? '<span class="task-status status-completed">✅ انجام شده</span>'
        : '<label class="task-checkbox-label"><input type="checkbox" class="task-checkbox" data-task-id="' + task.id + '" onchange="updateTaskStatus(this)"><span class="task-status status-pending">⏳ در انتظار</span></label>';
    
    taskCard.innerHTML = `
        <div class="task-header">
            <div class="task-title">${escapeHtml(task.title)}</div>
            <div class="task-header-actions">
                <span class="task-priority priority-${priorityLevel}">${priorityLabel}</span>
                <button class="delete-task-btn" data-task-id="${task.id}" onclick="deleteTask(this)" title="حذف تسک">
                    🗑️
                </button>
            </div>
        </div>
        <div class="task-body">${escapeHtml(task.body)}</div>
        <div class="task-footer">
            ${statusHTML}
            <span style="color: #999; font-size: 0.9em;">ID: ${task.id}</span>
        </div>
    `;
    
    // Insert before the form card
    const formCard = tasksGrid.querySelector('.add-task-form');
    if (formCard) {
        tasksGrid.insertBefore(taskCard, formCard);
    } else {
        tasksGrid.appendChild(taskCard);
    }
    
    // Animate in
    setTimeout(() => {
        taskCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        taskCard.style.opacity = '1';
        taskCard.style.transform = 'scale(1)';
    }, 10);
}

/**
 * Escape HTML to prevent XSS
 * @param text - Text to escape
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Handle add task form submission
 */
function initAddTaskForm() {
    const form = document.getElementById('addTaskForm');
    if (!form) {
        return;
    }
    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        const submitBtn = form.querySelector('.form-submit-btn');
        const originalText = submitBtn.textContent;
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.textContent = 'در حال افزودن...';
        try {
            const formData = new FormData(form);
            const taskData = {
                title: formData.get('title'),
                body: formData.get('body'),
                priority: parseInt(formData.get('priority'), 10),
                status: false
            };
            const response = await fetch('/task', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(taskData)
            });
            if (response.ok) {
                const newTask = await response.json();
                
                // Reset form
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                
                // Add new task to DOM
                addTaskToDOM(newTask);
            }
            else {
                const errorData = await response.json().catch(() => ({}));
                alert('خطا در افزودن تسک: ' + (errorData.message || 'خطای نامشخص'));
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }
        catch (error) {
            console.error('Error adding task:', error);
            alert('خطا در ارتباط با سرور');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}
// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        init();
        initAddTaskForm();
    });
}
else {
    init();
    initAddTaskForm();
}
//# sourceMappingURL=tasks.js.map
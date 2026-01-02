/**
 * Task Management TypeScript Module
 * Handles task status updates via API
 */

(function(): void {
    'use strict';

    /**
     * Updates task status to completed
     * @param checkbox - The checkbox element that triggered the update
     */
    async function updateTaskStatus(checkbox: HTMLInputElement): Promise<void> {
        const taskId: string | null = checkbox.getAttribute('data-task-id');
        const taskCard: Element | null = checkbox.closest('.task-card');
        
        if (!taskId) {
            console.error('Task ID not found');
            return;
        }
        
        // Disable checkbox during request
        checkbox.disabled = true;
        
        try {
            const response: Response = await fetch(`/task/${taskId}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (response.ok) {
                // Reload page on success
                window.location.reload();
            } else {
                // Revert checkbox state on error
                checkbox.checked = false;
                checkbox.disabled = false;
                alert('خطا در به‌روزرسانی وضعیت تسک');
            }
        } catch (error: unknown) {
            console.error('Error updating task status:', error);
            checkbox.checked = false;
            checkbox.disabled = false;
            alert('خطا در ارتباط با سرور');
        }
    }

    /**
     * Initialize task event listeners
     */
    function init(): void {
        // Use event delegation for dynamically added checkboxes
        document.addEventListener('change', function(event: Event): void {
            const target = event.target as HTMLElement;
            if (target && target.classList.contains('task-checkbox')) {
                updateTaskStatus(target as HTMLInputElement);
            }
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


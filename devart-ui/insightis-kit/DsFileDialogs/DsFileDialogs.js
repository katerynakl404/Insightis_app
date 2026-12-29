/* DsFileDialogs — the Delete confirm (Files page, rule 30 in page-changes/data-sources_files-landing.md).
   DevartUI Modal — the same recipe as the sidebar's Delete chat? (IK.ChatDialogs). A file has no Rename (user,
   2026-10-20: «забирай — його не буде»), so no Rename file dialog.

   IK.DsDeleteFilesDialog — DevartUI's ConfirmationDialog: "Delete file?" / "Delete N files?", one
     sentence, Cancel · Delete (destructive). It opens on CANCEL, not on Delete — the library's own
     rule, so Enter cannot confirm a deletion by accident. Deleting never happens without it.
     { open, onOpenChange, count: 1, onConfirm }                                                  */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.DsDeleteFilesDialog = function DsDeleteFilesDialog(p) {
    var many = (p.count || 1) > 1;
    return h(D.ConfirmationDialog, {
      open: !!p.open, onOpenChange: p.onOpenChange, variant: 'destructive',
      title: many ? 'Delete ' + p.count + ' files?' : 'Delete file?',
      description: many ? 'This action can\'t be undone. The selected files will be permanently removed.'
                        : 'This action can\'t be undone. The file will be permanently removed.',
      cancelLabel: 'Cancel', confirmLabel: 'Delete', onConfirm: p.onConfirm
    });
  };
})();

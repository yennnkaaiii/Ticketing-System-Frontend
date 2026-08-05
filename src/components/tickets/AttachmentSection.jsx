import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Paperclip, Download, Upload, FileText, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  fetchAttachments,
  uploadAttachment,
  selectAttachments,
  selectAttachmentUploading,
  selectAttachmentUploadProgress,
} from '../../features/attachments/attachmentSlice';
import { attachmentApi } from '../../api/attachmentApi';
import { selectUserDirectory } from '../../features/users/userSlice';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import { formatDate } from '../../utils/formatDate';

const PREVIEWABLE = ['png', 'jpg', 'jpeg', 'pdf'];

function getExtension(filename = '') {
  return filename.split('.').pop()?.toLowerCase() || '';
}

export default function AttachmentSection({ ticketId }) {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const attachments = useSelector(selectAttachments);
  const uploading = useSelector(selectAttachmentUploading);
  const uploadProgress = useSelector(selectAttachmentUploadProgress);
  const userDirectory = useSelector(selectUserDirectory);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    dispatch(fetchAttachments(ticketId));
  }, [dispatch, ticketId]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    dispatch(uploadAttachment({ ticketId, file }));
    e.target.value = '';
  };

  // Goes through axios (so the JWT auth header is attached) instead of a plain <a href>,
  // since attachment endpoints are expected to require authentication.
  const handleDownload = async (attachment) => {
    setDownloadingId(attachment.id);
    try {
      const blob = await attachmentApi.download(attachment.id);
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = attachment.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      toast.error(err.message || 'Gagal mengunduh file');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Lampiran</p>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.pdf"
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            variant="secondary"
            icon={Upload}
            loading={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? `Mengunggah ${uploadProgress}%` : 'Unggah File'}
          </Button>
        </div>
      </div>

      {attachments.length === 0 ? (
        <EmptyState icon={Paperclip} title="Belum ada lampiran" description="Unggah dokumen atau gambar pendukung." />
      ) : (
        <ul className="divide-y divide-surface-border rounded-lg border border-surface-border">
          {attachments.map((att) => {
            const ext = getExtension(att.filename);
            const isPreviewable = PREVIEWABLE.includes(ext);
            return (
              <li key={att.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  {ext === 'png' || ext === 'jpg' || ext === 'jpeg' ? (
                    <ImageIcon size={18} className="shrink-0 text-slate-400" />
                  ) : (
                    <FileText size={18} className="shrink-0 text-slate-400" />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-700">{att.filename}</p>
                    <p className="text-xs text-slate-400">
                      {userDirectory[att.uploadedBy]?.name || `User #${att.uploadedBy}`} &middot; {formatDate(att.timestamp)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {isPreviewable && att.url && (
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded p-1.5 text-slate-400 hover:bg-surface-muted hover:text-slate-600"
                      aria-label="Preview file"
                    >
                      <Paperclip size={15} />
                    </a>
                  )}
                  <button
                    onClick={() => handleDownload(att)}
                    disabled={downloadingId === att.id}
                    className="rounded p-1.5 text-slate-400 hover:bg-surface-muted hover:text-slate-600 disabled:opacity-50"
                    aria-label="Download file"
                  >
                    {downloadingId === att.id ? (
                      <span className="block h-[15px] w-[15px] animate-spin rounded-full border-2 border-slate-300 border-t-slate-500" />
                    ) : (
                      <Download size={15} />
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

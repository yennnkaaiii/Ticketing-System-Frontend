import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Send, Pencil, Trash2, X, Check, MessageSquare } from 'lucide-react';
import {
  fetchComments,
  addComment,
  editComment,
  removeComment,
  selectComments,
  selectCommentsStatus,
} from '../../features/comments/commentSlice';
import { useAuth } from '../../hooks/useAuth';
import { selectUserDirectory } from '../../features/users/userSlice';
import Textarea from '../common/Textarea';
import Button from '../common/Button';
import LoadingState from '../common/LoadingState';
import EmptyState from '../common/EmptyState';
import { formatRelativeTime } from '../../utils/formatDate';

export default function CommentSection({ ticketId }) {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const comments = useSelector(selectComments);
  const status = useSelector(selectCommentsStatus);
  const userDirectory = useSelector(selectUserDirectory);

  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    dispatch(fetchComments(ticketId));
  }, [dispatch, ticketId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmitting(true);
    const result = await dispatch(addComment({ ticketId, content: newComment.trim() }));
    setSubmitting(false);
    if (addComment.fulfilled.match(result)) setNewComment('');
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditValue(comment.content);
  };

  const saveEdit = async (commentId) => {
    if (!editValue.trim()) return;
    const result = await dispatch(editComment({ commentId, content: editValue.trim() }));
    if (editComment.fulfilled.match(result)) setEditingId(null);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="space-y-2">
        <Textarea
          id="new-comment"
          rows={3}
          placeholder="Tulis komentar..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div className="flex justify-end">
          <Button type="submit" icon={Send} loading={submitting} disabled={!newComment.trim()}>
            Kirim Komentar
          </Button>
        </div>
      </form>

      {status === 'loading' && <LoadingState label="Memuat komentar..." />}

      {status === 'succeeded' && comments.length === 0 && (
        <EmptyState icon={MessageSquare} title="Belum ada komentar" description="Jadilah yang pertama berkomentar." />
      )}

      <div className="space-y-3">
        {comments.map((comment) => {
          const isOwner = comment.authorId === user?.id;
          const isEditing = editingId === comment.id;
          return (
            <div key={comment.id} className="rounded-lg border border-surface-border p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    {userDirectory[comment.authorId]?.name || `User #${comment.authorId}`}
                  </p>
                  <p className="text-xs text-slate-400">{formatRelativeTime(comment.timestamp)}</p>
                </div>
                {isOwner && !isEditing && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => startEdit(comment)}
                      className="rounded p-1 text-slate-400 hover:bg-surface-muted hover:text-slate-600"
                      aria-label="Edit komentar"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => dispatch(removeComment({ commentId: comment.id }))}
                      className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      aria-label="Hapus komentar"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              {isEditing ? (
                <div className="mt-2 space-y-2">
                  <Textarea
                    rows={2}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" icon={X} onClick={() => setEditingId(null)}>
                      Batal
                    </Button>
                    <Button icon={Check} onClick={() => saveEdit(comment.id)}>
                      Simpan
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{comment.content}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

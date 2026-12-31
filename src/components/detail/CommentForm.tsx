const buttonClass =
  "flex h-10 w-20 items-center justify-center gap-1 cursor-pointer rounded-control leading-compact tracking-detail";

function CommentForm() {
  return (
    <form>
      <textarea
        aria-label="댓글 창"
        placeholder="로그인 후 댓글을 등록할 수 있습니다."
        readOnly
        className="block h-25.5 w-full resize-none rounded-md border
    border-detail-line px-5 py-4 placeholder:text-[#929292]"
      />

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          className={`${buttonClass} border border-detail-text-subtle`}
        >
          <img src="/assets/icons/camera24.svg" alt="" className="size-5" />
          사진
        </button>
        <button
          type="button"
          className={`${buttonClass} bg-detail-text text-on-primary`}
        >
          등록
        </button>
      </div>
    </form>
  );
}

export default CommentForm;

/** The company's mark: one square, cut in two by the same line as the two apps' marks. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 3H14.2L7.9 21H6.5A3.5 3.5 0 0 1 3 17.500V6.500A3.500 3.500 0 0 1 6.500 3Z" />
      <path d="M17.500 3H16.800L10.500 21H17.500A3.500 3.500 0 0 0 21 17.500V6.500A3.500 3.500 0 0 0 17.500 3Z" opacity=".5" />
    </svg>
  );
}

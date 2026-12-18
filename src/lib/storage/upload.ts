// 브라우저에서 파일을 저장소로 올리기 (S3·로컬 공통)
export async function putFile(url: string, file: File, contentType: string) {
  const response = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": contentType },
    body: file,
  });
  if (!response.ok) throw new Error("업로드 실패");
}

export type AttachmentInput = {
  id?: number;
  fileName: string;
  fileKey: string;
  size: number;
};

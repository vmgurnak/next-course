'use server';

export async function postTweet(formData: FormData) {
  const content = formData.get('content');
  console.log(content);
  console.log(Object.fromEntries(formData));
  console.log(Object.fromEntries(formData).content);
}

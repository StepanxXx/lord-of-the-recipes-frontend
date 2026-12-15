const AUTH_LOCK_NAME = 'foodies-auth';

let queue: Promise<unknown> = Promise.resolve();

export const withAuthLock = async <Result>(
  task: () => Promise<Result>
): Promise<Result> => {
  if (navigator.locks) {
    return navigator.locks.request(AUTH_LOCK_NAME, task);
  }

  const result = queue.then(task);
  queue = result.catch(() => undefined);

  return result;
};

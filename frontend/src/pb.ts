import Pocketbase, { type RecordFullListOptions, type RecordOptions } from 'pocketbase';
import useSWR from 'swr';

export const pb = new Pocketbase('/');
pb.autoCancellation(false);

export const useGetFullListWithSuspense = (
  collection: string | null,
  opts: RecordFullListOptions,
) => {
  return useSWR(
    collection == null ? null : ['getFullList', collection, opts],
    ([_, c, o]) => pb.collection(c).getFullList(o),
    { suspense: true },
  );
};

export const useGetFullList = (collection: string | null, opts: RecordFullListOptions) => {
  return useSWR(collection == null ? null : ['getFullList', collection, opts], ([_, c, o]) =>
    pb.collection(c).getFullList(o),
  );
};

export const useGetOne = (collection: string, id: string, opts?: RecordOptions) => {
  return useSWR(['getOne', collection, id, opts], () =>
    pb.collection(collection).getOne(id || '', opts),
  );
};

export const useGetOneWithSuspsense = (collection: string, id: string, opts?: RecordOptions) => {
  return useSWR(
    ['getOne', collection, id, opts],
    () => pb.collection(collection).getOne(id || '', opts),
    { suspense: true },
  );
};

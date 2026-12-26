const EMPTY_QUERY = {
  data: null,
  error: null,
  status: 'idle',
  invalidated: false,
  fetchInvalid: false,
}

export class QueryClient {
  queryCache = new Map()

  resetQuery(queryKey) {
    if (!this.hasKey(queryKey)) return
    const {
      initialData = null,
      listeners,
      status,
    } = this.getQuery(queryKey)
    this.setQuery(queryKey, {
      initialData,
      data: initialData,
      error: null,
      status: 'idle',
      invalidated: true,
      listeners,
      requestId: 0,
      fetchInvalid: status === 'pending' ? true : false,
    })
    this.notify(queryKey)
  }

  initQuery({ queryKey, initialData }) {
    if (this.hasKey(queryKey)) return

    this.setQuery(queryKey, {
      initialData,
      data: initialData,
      error: null,
      status: 'idle',
      invalidated: true,
      listeners: new Set(),
      requestId: 0,
      fetchInvalid: false,
    })
  }

  getQueryData(queryKey) {
    return this.queryCache.get(this.stringifyKey(queryKey))?.data
  }

  // 可能 旧有请求覆盖这里的新数据
  setQueryData({ queryKey, updater }) {
    if (!this.hasKey(queryKey)) return

    const query = this.getQuery(queryKey)
    this.setQuery(queryKey, {
      ...query,
      data:
        typeof updater === 'function'
          ? updater(query.data)
          : updater,
      status: 'success',
      invalidated: false,
      requestId: query.requestId + 1, // 无效化旧请求结果
    })
    this.notify(queryKey)
  }

  // 可能 请求中无效化
  invalidateQuery(queryKey) {
    if (!this.hasKey(queryKey)) return

    const query = this.getQuery(queryKey)
    this.queryCache.set(this.stringifyKey(queryKey), {
      ...query,
      invalidated: true,
      requestId: query.requestId + 1,
      fetchInvalid: query.status === 'pending' ? true : false,
    })
    this.notify(queryKey)
  }

  // 可能的请求去重
  async fetchQuery({ queryKey, queryFn, mapper }) {
    const query = this.getQuery(queryKey)
    const { invalidated, status, fetchInvalid } = query
    if (!invalidated) return
    if (status === 'pending' && !fetchInvalid) return
    if (status === 'error') return

    const requestId = query.requestId + 1
    try {
      this.setQuery(queryKey, {
        ...query,
        status: 'pending',
        requestId,
      })
      this.notify(queryKey)

      const result = await queryFn()

      const newQuery = this.getQuery(queryKey)
      if (newQuery.requestId === requestId) {
        this.setQuery(queryKey, {
          ...newQuery,
          data: mapper ? mapper(result) : result,
          status: 'success',
          invalidated: false,
          fetchInvalid: false,
        })
        this.notify(queryKey)
      }
    } catch (error) {
      const newQuery = this.getQuery(queryKey)
      if (newQuery.requestId === requestId) {
        this.setQuery(queryKey, {
          ...newQuery,
          error,
          status: 'error',
        })
        this.notify(queryKey)
      }
    }
  }

  subscribe(queryKey, listener, initialData) {
    if (!this.hasKey(queryKey)) {
      this.initQuery({ queryKey, initialData })
    }

    const query = this.getQuery(queryKey)
    query.listeners.add(listener)

    return () => {
      query.listeners.delete(listener)
    }
  }

  getSnapshot(queryKey) {
    return this.getQuery(queryKey)
  }

  notify(queryKey) {
    for (let listener of this.getQuery(queryKey).listeners) {
      listener()
    }
  }

  stringifyKey(queryKey) {
    return JSON.stringify(queryKey)
  }

  hasKey(queryKey) {
    return this.queryCache.has(this.stringifyKey(queryKey))
  }

  getQuery(queryKey) {
    return this.queryCache.get(this.stringifyKey(queryKey))
  }

  setQuery(queryKey, query) {
    return this.queryCache.set(
      this.stringifyKey(queryKey),
      query
    )
  }
}

export const queryClient = new QueryClient()

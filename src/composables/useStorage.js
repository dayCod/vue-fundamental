export function useStorage(key, val = null) {
  let storedValue = read()

  if (storedValue) {
    val = ref(storedValue)
  } else {
    val = ref(value)

    write()
  }

  watch (val, () => {
    write()
  })

  function read() {
    return JSON.parse(localStorage.getItem(key))
  }

  function write() {
    if (val.value == null || val.value == '') {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, val.value)
    }
  }

  return val
}

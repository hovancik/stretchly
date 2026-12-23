import 'chai/register-should'
import processList, { parseProcessList } from '../app/utils/processList'

describe('processList', () => {
  it('parses fastlist output', () => {
    parseProcessList('4\t0\tSystem\r\n120\t4\tMy App.exe\r\n').should.deep.equal([
      { pid: 4, ppid: 0, name: 'System' },
      { pid: 120, ppid: 4, name: 'My App.exe' }
    ])
  })

  it('lists the current process', async () => {
    const processes = await processList()
    processes.some(({ pid }) => pid === process.pid).should.be.equal(true)
  })
})

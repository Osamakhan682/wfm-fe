import Base from "./base";

class TaskRepository extends Base<any, any> {
  getTasks = async (url: string) => {
    return this.http(url, 'get');
  }
}

export default new TaskRepository();
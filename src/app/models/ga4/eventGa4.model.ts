export class EventGA4{

  public event: string;
  public funnel_name: string;
  public sub_funnel_name: string;

  constructor(data){
    this.event = data.event;
  }

}

function howManyTimes(time1,time2){
  let total = 0;
  let current = new Date(time1);
  const end = new Date(time2);
  
  const get12Hour = (date) => date.getHours() % 12 || 12;
  while (current < end)
    {
      const time = current.getTime();
      const mins = current.getMinutes();
      const secs = current.getSeconds();
      
      if (mins === 0 && secs === 0) 
      {
          const strikes = get12Hour(current);
          const strikeTime = time + strikes * 1000;
        
      if (strikeTime <= end.getTime()) {
            total += strikes;
            current = new Date(strikeTime);
            continue;
        }
        else 
          {
            total += Math.floor((end.getTime()- time) / 1000);
            break;
            
          }
        }
        
      if (mins === 30 && secs === 0) {
            if (time + 1000 <= end.getTime()) {
                total++;
                current = new Date(time + 1000);
                continue;
            } else {
                break;
            }
        }
        
        current = new Date(time + 1000);
    }
    
    return total;
}
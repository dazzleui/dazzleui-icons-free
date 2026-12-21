import {createElement} from "react";
import {LinearTimeRefreshCcwClock} from "../icons/LinearTimeRefreshCcwClock.js";
const styles={linear:LinearTimeRefreshCcwClock};
function RefreshCcwClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RefreshCcwClock};

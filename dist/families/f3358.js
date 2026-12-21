import {createElement} from "react";
import {LinearTimeClockSevenThirty} from "../icons/LinearTimeClockSevenThirty.js";
const styles={linear:LinearTimeClockSevenThirty};
function ClockSevenThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClockSevenThirty};

import {createElement} from "react";
import {LinearHolidaysSnowman} from "../icons/LinearHolidaysSnowman.js";
const styles={linear:LinearHolidaysSnowman};
function Snowman({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Snowman};

import {createElement} from "react";
import {LinearEducationScreenUsers} from "../icons/LinearEducationScreenUsers.js";
const styles={linear:LinearEducationScreenUsers};
function ScreenUsers({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ScreenUsers};

import {createElement} from "react";
import {LinearFilesMemo} from "../icons/LinearFilesMemo.js";
const styles={linear:LinearFilesMemo};
function Memo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Memo};

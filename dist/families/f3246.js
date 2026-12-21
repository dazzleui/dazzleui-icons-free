import {createElement} from "react";
import {LinearTextFormattingBorderClear} from "../icons/LinearTextFormattingBorderClear.js";
const styles={linear:LinearTextFormattingBorderClear};
function BorderClear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderClear};

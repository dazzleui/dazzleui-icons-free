import {createElement} from "react";
import {LinearTextFormattingListOl} from "../icons/LinearTextFormattingListOl.js";
const styles={linear:LinearTextFormattingListOl};
function ListOl({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ListOl};

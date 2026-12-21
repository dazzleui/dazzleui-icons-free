import {createElement} from "react";
import {LinearTextFormattingListUlAlt} from "../icons/LinearTextFormattingListUlAlt.js";
const styles={linear:LinearTextFormattingListUlAlt};
function ListUlAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ListUlAlt};

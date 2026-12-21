import {createElement} from "react";
import {LinearCommunicationMessageSquareSearch} from "../icons/LinearCommunicationMessageSquareSearch.js";
const styles={linear:LinearCommunicationMessageSquareSearch};
function MessageSquareSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareSearch};

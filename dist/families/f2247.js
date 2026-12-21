import {createElement} from "react";
import {LinearCommunicationMessageSquareList} from "../icons/LinearCommunicationMessageSquareList.js";
const styles={linear:LinearCommunicationMessageSquareList};
function MessageSquareList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareList};

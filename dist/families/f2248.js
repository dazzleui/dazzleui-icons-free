import {createElement} from "react";
import {LinearCommunicationMessageSquareLock} from "../icons/LinearCommunicationMessageSquareLock.js";
const styles={linear:LinearCommunicationMessageSquareLock};
function MessageSquareLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareLock};

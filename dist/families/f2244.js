import {createElement} from "react";
import {LinearCommunicationMessageSquareInfo} from "../icons/LinearCommunicationMessageSquareInfo.js";
const styles={linear:LinearCommunicationMessageSquareInfo};
function MessageSquareInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareInfo};

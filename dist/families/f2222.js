import {createElement} from "react";
import {LinearCommunicationMessageCircleList} from "../icons/LinearCommunicationMessageCircleList.js";
const styles={linear:LinearCommunicationMessageCircleList};
function MessageCircleList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleList};

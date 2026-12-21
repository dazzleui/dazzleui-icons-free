import {createElement} from "react";
import {LinearCommunicationMessageCircleSearch} from "../icons/LinearCommunicationMessageCircleSearch.js";
const styles={linear:LinearCommunicationMessageCircleSearch};
function MessageCircleSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageCircleSearch};

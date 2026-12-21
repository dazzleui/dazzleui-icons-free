import {createElement} from "react";
import {LinearCommunicationPodcast} from "../icons/LinearCommunicationPodcast.js";
const styles={linear:LinearCommunicationPodcast};
function Podcast({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Podcast};

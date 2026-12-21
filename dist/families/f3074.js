import {createElement} from "react";
import {LinearPeoplePollPeople} from "../icons/LinearPeoplePollPeople.js";
const styles={linear:LinearPeoplePollPeople};
function PollPeople({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PollPeople};

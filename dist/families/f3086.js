import {createElement} from "react";
import {LinearPeopleUserHeartAlt1} from "../icons/LinearPeopleUserHeartAlt1.js";
const styles={linear:LinearPeopleUserHeartAlt1};
function UserHeartAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserHeartAlt1};

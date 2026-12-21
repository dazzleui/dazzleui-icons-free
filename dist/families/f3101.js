import {createElement} from "react";
import {LinearPeopleUserRefreshAlt1} from "../icons/LinearPeopleUserRefreshAlt1.js";
const styles={linear:LinearPeopleUserRefreshAlt1};
function UserRefreshAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserRefreshAlt1};

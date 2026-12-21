const {createElement}=require("react");
const {LinearPeopleUserRefreshAlt1}=require("../icons/LinearPeopleUserRefreshAlt1.cjs");
const styles={linear:LinearPeopleUserRefreshAlt1};
function UserRefreshAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserRefreshAlt1=UserRefreshAlt1;

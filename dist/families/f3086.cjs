const {createElement}=require("react");
const {LinearPeopleUserHeartAlt1}=require("../icons/LinearPeopleUserHeartAlt1.cjs");
const styles={linear:LinearPeopleUserHeartAlt1};
function UserHeartAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserHeartAlt1=UserHeartAlt1;

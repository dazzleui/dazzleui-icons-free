const {createElement}=require("react");
const {LinearSecurityFileShieldAlt1}=require("../icons/LinearSecurityFileShieldAlt1.cjs");
const styles={linear:LinearSecurityFileShieldAlt1};
function FileShieldAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileShieldAlt1=FileShieldAlt1;

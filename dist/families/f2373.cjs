const {createElement}=require("react");
const {LinearDevicesMouseAlt1}=require("../icons/LinearDevicesMouseAlt1.cjs");
const styles={linear:LinearDevicesMouseAlt1};
function MouseAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MouseAlt1=MouseAlt1;

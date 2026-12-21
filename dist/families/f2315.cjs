const {createElement}=require("react");
const {LinearDevicesKeyboardAlt1}=require("../icons/LinearDevicesKeyboardAlt1.cjs");
const styles={linear:LinearDevicesKeyboardAlt1};
function KeyboardAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.KeyboardAlt1=KeyboardAlt1;

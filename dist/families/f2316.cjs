const {createElement}=require("react");
const {LinearDevicesKeyboardAlt}=require("../icons/LinearDevicesKeyboardAlt.cjs");
const styles={linear:LinearDevicesKeyboardAlt};
function KeyboardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.KeyboardAlt=KeyboardAlt;

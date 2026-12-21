const {createElement}=require("react");
const {LinearDevicesKeyboard}=require("../icons/LinearDevicesKeyboard.cjs");
const styles={linear:LinearDevicesKeyboard};
function Keyboard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Keyboard=Keyboard;

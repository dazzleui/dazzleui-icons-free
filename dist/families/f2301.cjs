const {createElement}=require("react");
const {LinearDevicesDesktopComputer}=require("../icons/LinearDevicesDesktopComputer.cjs");
const styles={linear:LinearDevicesDesktopComputer};
function DesktopComputer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DesktopComputer=DesktopComputer;

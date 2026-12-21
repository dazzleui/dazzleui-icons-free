const {createElement}=require("react");
const {LinearDevicesServer}=require("../icons/LinearDevicesServer.cjs");
const styles={linear:LinearDevicesServer};
function Server({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Server=Server;

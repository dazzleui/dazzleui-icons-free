const {createElement}=require("react");
const {LinearDevicesWatch}=require("../icons/LinearDevicesWatch.cjs");
const styles={linear:LinearDevicesWatch};
function Watch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Watch=Watch;

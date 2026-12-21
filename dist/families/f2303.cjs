const {createElement}=require("react");
const {LinearDevicesDisc}=require("../icons/LinearDevicesDisc.cjs");
const styles={linear:LinearDevicesDisc};
function Disc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Disc=Disc;

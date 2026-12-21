const {createElement}=require("react");
const {LinearDevicesFloppyDiskAlt}=require("../icons/LinearDevicesFloppyDiskAlt.cjs");
const styles={linear:LinearDevicesFloppyDiskAlt};
function FloppyDiskAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FloppyDiskAlt=FloppyDiskAlt;

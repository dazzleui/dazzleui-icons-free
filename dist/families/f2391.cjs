const {createElement}=require("react");
const {LinearDevicesTabletAlt}=require("../icons/LinearDevicesTabletAlt.cjs");
const styles={linear:LinearDevicesTabletAlt};
function TabletAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TabletAlt=TabletAlt;

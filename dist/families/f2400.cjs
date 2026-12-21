const {createElement}=require("react");
const {LinearDevicesWatchAlt}=require("../icons/LinearDevicesWatchAlt.cjs");
const styles={linear:LinearDevicesWatchAlt};
function WatchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WatchAlt=WatchAlt;

const {createElement}=require("react");
const {LinearMediaPlaybackExpand}=require("../icons/LinearMediaPlaybackExpand.cjs");
const styles={linear:LinearMediaPlaybackExpand};
function Expand({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Expand=Expand;

const {createElement}=require("react");
const {LinearMediaPlaybackVolumePlus}=require("../icons/LinearMediaPlaybackVolumePlus.cjs");
const styles={linear:LinearMediaPlaybackVolumePlus};
function VolumePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VolumePlus=VolumePlus;

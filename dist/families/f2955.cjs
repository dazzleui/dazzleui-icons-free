const {createElement}=require("react");
const {LinearMediaPlaybackCompress}=require("../icons/LinearMediaPlaybackCompress.cjs");
const styles={linear:LinearMediaPlaybackCompress};
function Compress({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Compress=Compress;

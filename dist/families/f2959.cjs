const {createElement}=require("react");
const {LinearMediaPlaybackExpandWide}=require("../icons/LinearMediaPlaybackExpandWide.cjs");
const styles={linear:LinearMediaPlaybackExpandWide};
function ExpandWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ExpandWide=ExpandWide;

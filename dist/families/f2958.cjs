const {createElement}=require("react");
const {LinearMediaPlaybackExpandAlt}=require("../icons/LinearMediaPlaybackExpandAlt.cjs");
const styles={linear:LinearMediaPlaybackExpandAlt};
function ExpandAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ExpandAlt=ExpandAlt;

const {createElement}=require("react");
const {LinearMediaPlaybackCompressWide}=require("../icons/LinearMediaPlaybackCompressWide.cjs");
const styles={linear:LinearMediaPlaybackCompressWide};
function CompressWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CompressWide=CompressWide;

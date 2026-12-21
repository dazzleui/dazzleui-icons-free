const {createElement}=require("react");
const {LinearMediaPlaybackCompressAlt2}=require("../icons/LinearMediaPlaybackCompressAlt2.cjs");
const styles={linear:LinearMediaPlaybackCompressAlt2};
function CompressAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CompressAlt2=CompressAlt2;

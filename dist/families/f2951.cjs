const {createElement}=require("react");
const {LinearMediaPlaybackCompressAlt1}=require("../icons/LinearMediaPlaybackCompressAlt1.cjs");
const styles={linear:LinearMediaPlaybackCompressAlt1};
function CompressAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CompressAlt1=CompressAlt1;

const {createElement}=require("react");
const {LinearTextFormattingHashtag}=require("../icons/LinearTextFormattingHashtag.cjs");
const styles={linear:LinearTextFormattingHashtag};
function Hashtag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Hashtag=Hashtag;

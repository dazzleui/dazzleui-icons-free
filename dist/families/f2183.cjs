const {createElement}=require("react");
const {LinearCommunicationMailHeart}=require("../icons/LinearCommunicationMailHeart.cjs");
const styles={linear:LinearCommunicationMailHeart};
function MailHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailHeart=MailHeart;

#import <Cocoa/Cocoa.h>
int main(int argc,char **argv){@autoreleasepool{
NSBitmapImageRep *b=[[NSBitmapImageRep alloc]initWithBitmapDataPlanes:NULL pixelsWide:1024 pixelsHigh:1024 bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
[NSGraphicsContext setCurrentContext:[NSGraphicsContext graphicsContextWithBitmapImageRep:b]];
[[NSColor blackColor] set];[[NSBezierPath bezierPathWithRoundedRect:NSMakeRect(72,72,880,880) xRadius:200 yRadius:200] fill];
NSFont *font=[NSFont systemFontOfSize:655 weight:NSFontWeightMedium];
NSBezierPath *p=[NSBezierPath bezierPath];[p moveToPoint:NSZeroPoint];[p appendBezierPathWithGlyph:[font glyphWithName:@"X"] inFont:font];
NSRect rect=p.bounds;NSLog(@"%@ %@",font.fontName,NSStringFromRect(rect));
NSAffineTransform *t=[NSAffineTransform transform];[t translateXBy:512-NSMidX(rect) yBy:588-NSMidY(rect)];[p transformUsingAffineTransform:t];[[NSColor whiteColor]set];[p fill];
NSString *s=@(argv[1]);NSDictionary *attrs=@{NSFontAttributeName:[NSFont systemFontOfSize:108 weight:NSFontWeightMedium],NSForegroundColorAttributeName:NSColor.whiteColor};
NSSize z=[s sizeWithAttributes:attrs];[s drawAtPoint:NSMakePoint(512-z.width/2,239-z.height/2) withAttributes:attrs];
[[b representationUsingType:NSBitmapImageFileTypePNG properties:@{}]writeToFile:@(argv[2]) atomically:YES];}}

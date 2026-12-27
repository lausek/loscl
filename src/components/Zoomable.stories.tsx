import { expect, fireEvent, fn, waitFor } from "storybook/test";
import preview from "../../.storybook/preview";
import { SectionTitle } from "./Section";
import { Zoomable } from "./Zoomable";

const onZoom = fn();

const meta = preview.meta({ title: "Zoomable", component: Zoomable });

const stripes = "repeating-linear-gradient(45deg, var(--series-1) 0 20px, var(--series-4) 0 40px)";

export const All = meta.story({
  name: "Zoomable",
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      <section>
        <SectionTitle>As wide as its frame</SectionTitle>
        <div style={{ height: "220px" }}>
          <Zoomable label="Long page" onZoom={onZoom}>
            <div style={{ "aspect-ratio": "1 / 3", background: stripes }} />
          </Zoomable>
        </div>
      </section>
      <section>
        <SectionTitle>All of it in view</SectionTitle>
        <div style={{ height: "220px" }}>
          <Zoomable label="Picture" fit="page">
            <div style={{ height: "100%", background: stripes }} />
          </Zoomable>
        </div>
      </section>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onZoom.mockClear();
    const page = canvas.getByRole("region", { name: "Long page" });
    const picture = canvas.getByRole("region", { name: "Picture" });
    await expect(page.scrollWidth).toBe(page.clientWidth);
    await expect(picture.scrollHeight).toBe(picture.clientHeight);

    // The point under the fingers stays where it is.
    const box = picture.getBoundingClientRect();
    fireEvent.dblClick(picture, { clientX: box.left + 50, clientY: box.top + 40 });
    await expect(picture.scrollWidth).toBe(Math.round(picture.clientWidth * 2.5));
    await expect(Math.round(picture.scrollLeft)).toBe(75);
    await expect(Math.round(picture.scrollTop)).toBe(60);
    fireEvent.dblClick(picture);
    await expect(picture.scrollWidth).toBe(picture.clientWidth);

    const width = page.clientWidth;
    const finger = (identifier: number, x: number, y = 100) =>
      new Touch({ identifier, target: page, clientX: x, clientY: y });
    fireEvent.touchStart(page, { touches: [finger(1, 100), finger(2, 150)] });
    fireEvent.touchMove(page, { touches: [finger(1, 75), finger(2, 175)] });
    await expect(page.scrollWidth).toBe(width * 2);

    // Moving both fingers in parallel moves the content along.
    const { scrollLeft, scrollTop } = page;
    fireEvent.touchMove(page, { touches: [finger(1, 55, 70), finger(2, 155, 70)] });
    await expect(page.scrollWidth).toBe(width * 2);
    await expect(Math.round(page.scrollLeft - scrollLeft)).toBe(20);
    await expect(Math.round(page.scrollTop - scrollTop)).toBe(30);

    // A third finger and lifting one of the first two change neither zoom nor position.
    const third = finger(3, 195, 70);
    fireEvent.touchStart(page, { touches: [finger(1, 55, 70), finger(2, 155, 70), third] });
    fireEvent.touchEnd(page, { touches: [finger(2, 155, 70), third] });
    fireEvent.touchMove(page, { touches: [finger(2, 155, 70), third] });
    await expect(page.scrollWidth).toBe(width * 2);
    await expect(Math.round(page.scrollLeft - scrollLeft)).toBe(20);
    await expect(Math.round(page.scrollTop - scrollTop)).toBe(30);
    fireEvent.touchEnd(page, { touches: [] });
    await waitFor(() => expect(onZoom).toHaveBeenLastCalledWith(2));

    page.focus();
    await userEvent.keyboard("0");
    await expect(page.scrollWidth).toBe(width);
    await userEvent.keyboard("-");
    await expect(page.scrollWidth).toBe(width);
    await waitFor(() => expect(onZoom).toHaveBeenLastCalledWith(1));
  },
});
